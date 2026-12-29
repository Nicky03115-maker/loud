---
permalink: /sw.js
---
{% capture base %}{% include_relative v593-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}
{% capture p594a %}{% include_relative _v594/sw-001-001.txt %}{% endcapture %}{% assign q594a = p594a | split: '@@V594@@' %}
{% assign sw0o = q594a[0] %}{% assign sw0n = q594a[1] %}
{{ old | replace: sw0o, sw0n }}