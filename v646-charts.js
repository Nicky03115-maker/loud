---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v644-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v646/charts280-001-001.txt %}{% include_relative _v646/charts280-001-002.txt %}{% include_relative _v646/charts280-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V646@@' %}{% assign charts2800o = q630[0] %}{% assign charts2800n = q630[1] %}{% assign charts2801o = q630[2] %}{% assign charts2801n = q630[3] %}{{ old | replace: charts2800o, charts2800n | replace: charts2801o, charts2801n }}