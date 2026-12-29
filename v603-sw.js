---
permalink: /sw.js
---
{% capture base %}{% include_relative v602-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p603 %}{% include_relative _v603/sw-001-001.txt %}{% endcapture %}{% assign q603 = p603 | split: '@@V603@@' %}
{% assign sw0o = q603[0] %}{% assign sw0n = q603[1] %}
{{ old | replace: sw0o, sw0n }}