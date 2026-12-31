---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v646-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v648/charts281-001-001.txt %}{% include_relative _v648/charts281-001-002.txt %}{% include_relative _v648/charts281-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V647@@' %}{% assign charts2810o = q630[0] %}{% assign charts2810n = q630[1] %}{% assign charts2811o = q630[2] %}{% assign charts2811n = q630[3] %}{{ old | replace: charts2810o, charts2810n | replace: charts2811o, charts2811n }}