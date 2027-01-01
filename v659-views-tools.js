---
permalink: /js/views/tools.js
---
{% capture base %}{% include_relative v627-views-tools.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/tools.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v659/tools-001-001.txt %}{% include_relative _v659/tools-001-002.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V659@@' %}{% assign tools0o = q630[0] %}{% assign tools0n = q630[1] %}{% assign tools1o = q630[2] %}{% assign tools1n = q630[3] %}{% assign tools2o = q630[4] %}{% assign tools2n = q630[5] %}{{ old | replace: tools0o, tools0n | replace: tools1o, tools1n | replace: tools2o, tools2n }}