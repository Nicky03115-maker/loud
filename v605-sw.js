---
permalink: /sw.js
---
{% capture base %}{% include_relative v604-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p605 %}{% include_relative _v605/sw-001-001.txt %}{% endcapture %}{% assign q605 = p605 | split: '@@V605@@' %}
{% assign sw0o = q605[0] %}{% assign sw0n = q605[1] %}
{{ old | replace: sw0o, sw0n }}
