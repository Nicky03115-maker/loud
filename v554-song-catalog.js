---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v552-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v554/cat-001-001.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V554@@' %}{% assign cat0o = q550[0] %}{% assign cat0n = q550[1] %}{% assign cat1o = q550[2] %}{% assign cat1n = q550[3] %}{% assign cat2o = q550[4] %}{% assign cat2n = q550[5] %}{% assign cat3o = q550[6] %}{% assign cat3n = q550[7] %}{% assign cat4o = q550[8] %}{% assign cat4n = q550[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}