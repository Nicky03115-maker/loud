---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v591-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p593 %}{% include_relative _v593/cat-001-001.txt %}{% endcapture %}{% assign q593 = p593 | split: '@@V593@@' %}{% assign cat0o = q593[0] %}{% assign cat0n = q593[1] %}{% assign cat1o = q593[2] %}{% assign cat1n = q593[3] %}{% assign cat2o = q593[4] %}{% assign cat2n = q593[5] %}{% assign cat3o = q593[6] %}{% assign cat3n = q593[7] %}{% assign cat4o = q593[8] %}{% assign cat4n = q593[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}