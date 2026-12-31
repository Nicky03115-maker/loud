---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v636-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v638/charts276-001-001.txt %}{% include_relative _v638/charts276-001-002.txt %}{% include_relative _v638/charts276-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V638@@' %}{% assign charts2760o = q630[0] %}{% assign charts2760n = q630[1] %}{% assign charts2761o = q630[2] %}{% assign charts2761n = q630[3] %}{{ old | replace: charts2760o, charts2760n | replace: charts2761o, charts2761n }}