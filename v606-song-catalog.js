---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v604-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p606 %}{% include_relative _v606/cat-001-001.txt %}{% endcapture %}{% assign q606 = p606 | split: '@@V606@@' %}
{% assign cat0o = q606[0] %}{% assign cat0n = q606[1] %}
{% assign cat1o = q606[2] %}{% assign cat1n = q606[3] %}
{% assign cat2o = q606[4] %}{% assign cat2n = q606[5] %}
{% assign cat3o = q606[6] %}{% assign cat3n = q606[7] %}
{% assign cat4o = q606[8] %}{% assign cat4n = q606[9] %}
{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}
