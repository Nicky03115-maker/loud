---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v546-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p548 %}{% include_relative _v548/cat-001-001.txt %}{% endcapture %}{% assign q548 = p548 | split: '@@V548@@' %}{% assign cat0o = q548[0] %}{% assign cat0n = q548[1] %}{% assign cat1o = q548[2] %}{% assign cat1n = q548[3] %}{% assign cat2o = q548[4] %}{% assign cat2n = q548[5] %}{% assign cat3o = q548[6] %}{% assign cat3n = q548[7] %}{% assign cat4o = q548[8] %}{% assign cat4n = q548[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}