---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v572-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p574 %}{% include_relative _v574/cat-001-001.txt %}{% endcapture %}{% assign q574 = p574 | split: '@@V574@@' %}{% assign cat0o = q574[0] %}{% assign cat0n = q574[1] %}{% assign cat1o = q574[2] %}{% assign cat1n = q574[3] %}{% assign cat2o = q574[4] %}{% assign cat2n = q574[5] %}{% assign cat3o = q574[6] %}{% assign cat3n = q574[7] %}{% assign cat4o = q574[8] %}{% assign cat4n = q574[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}
