---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v544-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p546 %}{% include_relative _v546/cat-001-001.txt %}{% endcapture %}{% assign q546 = p546 | split: '@@V546@@' %}{% assign cat0o = q546[0] %}{% assign cat0n = q546[1] %}{% assign cat1o = q546[2] %}{% assign cat1n = q546[3] %}{% assign cat2o = q546[4] %}{% assign cat2n = q546[5] %}{% assign cat3o = q546[6] %}{% assign cat3n = q546[7] %}{% assign cat4o = q546[8] %}{% assign cat4n = q546[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}
