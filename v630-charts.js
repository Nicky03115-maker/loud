---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v628-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v630/charts272-001-001.txt %}{% include_relative _v630/charts272-001-002.txt %}{% include_relative _v630/charts272-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V630@@' %}{% assign charts2720o = q630[0] %}{% assign charts2720n = q630[1] %}{% assign charts2721o = q630[2] %}{% assign charts2721n = q630[3] %}{{ old | replace: charts2720o, charts2720n | replace: charts2721o, charts2721n }}