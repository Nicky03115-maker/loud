---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v556-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p565 %}{% include_relative _v565/chordpanel-001.txt %}{% include_relative _v565/chordpanel-002.txt %}{% endcapture %}{% assign q565 = p565 | split: '@@V565@@' %}{% assign cp0o = q565[0] %}{% assign cp0n = q565[1] %}{% assign cp1o = q565[2] %}{% assign cp1n = q565[3] %}{% assign cp2o = q565[4] %}{% assign cp2n = q565[5] %}{% assign cp3o = q565[6] %}{% assign cp3n = q565[7] %}{{ old | replace: cp0o, cp0n | replace: cp1o, cp1n | replace: cp2o, cp2n | replace: cp3o, cp3n }}