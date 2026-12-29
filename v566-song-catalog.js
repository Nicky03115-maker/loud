---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v564-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v566/cat-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V566@@' %}{% assign cat0o = q557[0] %}{% assign cat0n = q557[1] %}{% assign cat1o = q557[2] %}{% assign cat1n = q557[3] %}{% assign cat2o = q557[4] %}{% assign cat2n = q557[5] %}{% assign cat3o = q557[6] %}{% assign cat3n = q557[7] %}{% assign cat4o = q557[8] %}{% assign cat4n = q557[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}