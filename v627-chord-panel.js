---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v592-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v627/panelv-001-001.txt %}{% include_relative _v627/panelv-001-002.txt %}{% include_relative _v627/panelv-001-003.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign panelv0o = q619[0] %}{% assign panelv0n = q619[1] %}{% assign panelv1o = q619[2] %}{% assign panelv1n = q619[3] %}{% assign panelv2o = q619[4] %}{% assign panelv2n = q619[5] %}{% assign panelv3o = q619[6] %}{% assign panelv3n = q619[7] %}{{ old | replace: panelv0o, panelv0n | replace: panelv1o, panelv1n | replace: panelv2o, panelv2n | replace: panelv3o, panelv3n }}