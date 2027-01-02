---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v643-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v669/panel-001-001.txt %}{% include_relative _v669/panel-001-002.txt %}{% include_relative _v669/panel-001-003.txt %}{% include_relative _v669/panel-001-004.txt %}{% include_relative _v669/panel-001-005.txt %}{% include_relative _v669/panel-001-006.txt %}{% include_relative _v669/panel-001-007.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign panel0o = q630[0] %}{% assign panel0n = q630[1] %}{% assign panel1o = q630[2] %}{% assign panel1n = q630[3] %}{% assign panel2o = q630[4] %}{% assign panel2n = q630[5] %}{% assign panel3o = q630[6] %}{% assign panel3n = q630[7] %}{{ old | replace: panel0o, panel0n | replace: panel1o, panel1n | replace: panel2o, panel2n | replace: panel3o, panel3n }}