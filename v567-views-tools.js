---
permalink: /js/views/tools.js
---
{% capture base %}{% include_relative v549-views-tools.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/tools.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v567/toolsv-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V567@@' %}{% assign toolv0o = q557[0] %}{% assign toolv0n = q557[1] %}{{ old | replace: toolv0o, toolv0n }}