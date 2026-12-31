---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v640-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v642/charts278-001-001.txt %}{% include_relative _v642/charts278-001-002.txt %}{% include_relative _v642/charts278-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V642@@' %}{% assign charts2780o = q630[0] %}{% assign charts2780n = q630[1] %}{% assign charts2781o = q630[2] %}{% assign charts2781n = q630[3] %}{{ old | replace: charts2780o, charts2780n | replace: charts2781o, charts2781n }}