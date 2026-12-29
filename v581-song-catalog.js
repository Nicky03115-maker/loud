---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v578-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p581 %}{% include_relative _v581/cat-001-001.txt %}{% endcapture %}{% assign q581 = p581 | split: '@@V581@@' %}{% assign cat0o = q581[0] %}{% assign cat0n = q581[1] %}{% assign cat1o = q581[2] %}{% assign cat1n = q581[3] %}{% assign cat2o = q581[4] %}{% assign cat2n = q581[5] %}{% assign cat3o = q581[6] %}{% assign cat3n = q581[7] %}{% assign cat4o = q581[8] %}{% assign cat4n = q581[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}