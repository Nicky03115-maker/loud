---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v632-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v634/charts274-001-001.txt %}{% include_relative _v634/charts274-001-002.txt %}{% include_relative _v634/charts274-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V634@@' %}{% assign charts2740o = q630[0] %}{% assign charts2740n = q630[1] %}{% assign charts2741o = q630[2] %}{% assign charts2741n = q630[3] %}{{ old | replace: charts2740o, charts2740n | replace: charts2741o, charts2741n }}