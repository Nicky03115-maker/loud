---
permalink: /sw.js
---
{% capture base %}{% include_relative v628-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p629 %}{% include_relative _v629/swv-001-001.txt %}{% include_relative _v629/swv-001-002.txt %}{% endcapture %}{% assign q629 = p629 | split: '@@V629@@' %}{% assign swv0o = q629[0] %}{% assign swv0n = q629[1] %}{{ old | replace: swv0o, swv0n }}