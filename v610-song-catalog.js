---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v608-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p610 %}{% include_relative _v610/cat-001-001.txt %}{% endcapture %}{% assign q610 = p610 | split: '@@V609@@' %}{% assign cat0o = q610[0] %}{% assign cat0n = q610[1] %}{% assign cat1o = q610[2] %}{% assign cat1n = q610[3] %}{% assign cat2o = q610[4] %}{% assign cat2n = q610[5] %}{% assign cat3o = q610[6] %}{% assign cat3n = q610[7] %}{% assign cat4o = q610[8] %}{% assign cat4n = q610[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}