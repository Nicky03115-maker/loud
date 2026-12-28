---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v574-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p576 %}{% include_relative _v576/cat-001-001.txt %}{% endcapture %}{% assign q576 = p576 | split: '@@V576@@' %}{% assign cat0o = q576[0] %}{% assign cat0n = q576[1] %}{% assign cat1o = q576[2] %}{% assign cat1n = q576[3] %}{% assign cat2o = q576[4] %}{% assign cat2n = q576[5] %}{% assign cat3o = q576[6] %}{% assign cat3n = q576[7] %}{% assign cat4o = q576[8] %}{% assign cat4n = q576[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}