---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v583-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v585/cat-001-001.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V585@@' %}{% assign cat0o = q583[0] %}{% assign cat0n = q583[1] %}{% assign cat1o = q583[2] %}{% assign cat1n = q583[3] %}{% assign cat2o = q583[4] %}{% assign cat2n = q583[5] %}{% assign cat3o = q583[6] %}{% assign cat3n = q583[7] %}{% assign cat4o = q583[8] %}{% assign cat4n = q583[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}
