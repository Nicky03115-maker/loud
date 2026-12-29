---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v587-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p588 %}{% include_relative _v589/cat-001-001.txt %}{% endcapture %}{% assign q588 = p588 | split: '@@V589@@' %}{% assign cat0o = q588[0] %}{% assign cat0n = q588[1] %}{% assign cat1o = q588[2] %}{% assign cat1n = q588[3] %}{% assign cat2o = q588[4] %}{% assign cat2n = q588[5] %}{% assign cat3o = q588[6] %}{% assign cat3n = q588[7] %}{% assign cat4o = q588[8] %}{% assign cat4n = q588[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n | strip }}

