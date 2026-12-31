---
permalink: /js/views/today.js
---
{% capture base %}{% include_relative v631-today-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/today.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v635/today-001-001.txt %}{% include_relative _v635/today-001-002.txt %}{% include_relative _v635/today-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V635@@' %}{% assign today0o = q630[0] %}{% assign today0n = q630[1] %}{% assign today1o = q630[2] %}{% assign today1n = q630[3] %}{% assign today2o = q630[4] %}{% assign today2n = q630[5] %}{% assign today3o = q630[6] %}{% assign today3n = q630[7] %}{{ old | replace: today0o, today0n | replace: today1o, today1n | replace: today2o, today2n | replace: today3o, today3n }}