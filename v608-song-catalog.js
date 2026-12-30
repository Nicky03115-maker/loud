---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v606-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p608 %}{% include_relative _v608/cat-001-001.txt %}{% endcapture %}{% assign q608 = p608 | split: '@@V587@@' %}{% assign cat0o = q608[0] %}{% assign cat0n = q608[1] %}{% assign cat1o = q608[2] %}{% assign cat1n = q608[3] %}{% assign cat2o = q608[4] %}{% assign cat2n = q608[5] %}{% assign cat3o = q608[6] %}{% assign cat3n = q608[7] %}{% assign cat4o = q608[8] %}{% assign cat4n = q608[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}