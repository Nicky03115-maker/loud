---
permalink: /sw.js
---
{% capture base %}{% include_relative v639-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v640/swv-001-001.txt %}{% include_relative _v640/swv-001-002.txt %}{% include_relative _v640/swv-001-003.txt %}{% include_relative _v640/swv-001-004.txt %}{% include_relative _v640/swv-001-005.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V640@@' %}{% assign swv0o = q630[0] %}{% assign swv0n = q630[1] %}{{ old | replace: swv0o, swv0n }}