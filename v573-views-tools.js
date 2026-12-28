---
permalink: /js/views/tools.js
---
{% capture base %}{% include_relative v567-views-tools.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/tools.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p573 %}{% include_relative _v573/toolsv-001-001.txt %}{% endcapture %}{% assign q573 = p573 | split: '@@V573@@' %}{% assign toolv0o = q573[0] %}{% assign toolv0n = q573[1] %}{% assign toolv1o = q573[2] %}{% assign toolv1n = q573[3] %}{% assign toolv2o = q573[4] %}{% assign toolv2n = q573[5] %}{% assign toolv3o = q573[6] %}{% assign toolv3n = q573[7] %}{{ old | replace: toolv0o, toolv0n | replace: toolv1o, toolv1n | replace: toolv2o, toolv2n | replace: toolv3o, toolv3n }}