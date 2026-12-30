---
permalink: /sw.js
---
{% capture base %}{% include_relative v605-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p606 %}{% include_relative _v606/sw-001-001.txt %}{% endcapture %}{% assign q606 = p606 | split: '@@V606@@' %}
{% assign sw0o = q606[0] %}{% assign sw0n = q606[1] %}
{% assign sw1o = q606[2] %}{% assign sw1n = q606[3] %}
{{ old | replace: sw0o, sw0n | replace: sw1o, sw1n }}
