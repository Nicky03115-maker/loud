---
permalink: /sw.js
---
{% capture base %}{% include_relative v626-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v627/swv-001-001.txt %}{% include_relative _v627/swv-001-002.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign swv0o = q619[0] %}{% assign swv0n = q619[1] %}{{ old | replace: swv0o, swv0n }}