---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v638-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v640/charts277-001-001.txt %}{% include_relative _v640/charts277-001-002.txt %}{% include_relative _v640/charts277-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V640@@' %}{% assign charts2770o = q630[0] %}{% assign charts2770n = q630[1] %}{% assign charts2771o = q630[2] %}{% assign charts2771n = q630[3] %}{{ old | replace: charts2770o, charts2770n | replace: charts2771o, charts2771n }}