---
permalink: /sw.js
---
{% capture base %}{% include_relative v601-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p602 %}{% include_relative _v602/sw-001-001.txt %}{% endcapture %}{% assign q602 = p602 | split: '@@V602@@' %}
{% assign sw0o = q602[0] %}{% assign sw0n = q602[1] %}
{{ old | replace: sw0o, sw0n }}