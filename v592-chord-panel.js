---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v565-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p592 %}{% include_relative _v592/chord-001-001.txt %}{% include_relative _v592/chord-001-002.txt %}{% include_relative _v592/chord-001-003.txt %}{% endcapture %}{% assign q592 = p592 | split: '@@V592@@' %}{% assign chord0o = q592[0] %}{% assign chord0n = q592[1] %}{% assign chord1o = q592[2] %}{% assign chord1n = q592[3] %}{% assign chord2o = q592[4] %}{% assign chord2n = q592[5] %}{{ old | replace: chord0o, chord0n | replace: chord1o, chord1n | replace: chord2o, chord2n }}