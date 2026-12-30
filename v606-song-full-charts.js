---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v604-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p606 %}{% include_relative _v606/full-001-001.txt %}{% endcapture %}{% assign q606 = p606 | split: '@@V606@@' %}
{% assign full0o = q606[0] %}{% assign full0n = q606[1] %}
{% assign full1o = q606[2] %}{% assign full1n = q606[3] %}
{{ old | replace: full0o, full0n | replace: full1o, full1n }}
