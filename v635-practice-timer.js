---
permalink: /js/practice-timer.js
---
{% capture base %}{% include_relative v631-practice-timer.js %}{% endcapture %}{% assign strip = '---
permalink: /js/practice-timer.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v635/ptimer-001-001.txt %}{% include_relative _v635/ptimer-001-002.txt %}{% include_relative _v635/ptimer-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V635@@' %}{% assign ptimer0o = q630[0] %}{% assign ptimer0n = q630[1] %}{% assign ptimer1o = q630[2] %}{% assign ptimer1n = q630[3] %}{{ old | replace: ptimer0o, ptimer0n | replace: ptimer1o, ptimer1n }}