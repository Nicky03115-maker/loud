---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v627-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v643/panel-001-001.txt %}{% include_relative _v643/panel-001-002.txt %}{% include_relative _v643/panel-001-003.txt %}{% include_relative _v643/panel-001-004.txt %}{% include_relative _v643/panel-001-005.txt %}{% include_relative _v643/panel-001-006.txt %}{% include_relative _v643/panel-001-007.txt %}{% include_relative _v643/panel-001-008.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V643@@' %}{% assign panel0o = q630[0] %}{% assign panel0n = q630[1] %}{{ old | replace: panel0o, panel0n }}