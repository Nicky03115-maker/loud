---
permalink: /js/extras.js
---
{% capture base %}{% include_relative v543-extras.js %}{% endcapture %}{% assign strip = '---
permalink: /js/extras.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v665/extras-001-001.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign extras0o = q630[0] %}{% assign extras0n = q630[1] %}{{ old | replace: extras0o, extras0n }}