---
permalink: /js/song-expansion270-charts.js
---
{% capture base %}{% include_relative v630-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-expansion270-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v632/charts273-001-001.txt %}{% include_relative _v632/charts273-001-002.txt %}{% include_relative _v632/charts273-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V632@@' %}{% assign charts2730o = q630[0] %}{% assign charts2730n = q630[1] %}{% assign charts2731o = q630[2] %}{% assign charts2731n = q630[3] %}{{ old | replace: charts2730o, charts2730n | replace: charts2731o, charts2731n }}