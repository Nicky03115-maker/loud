---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v597-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p599 %}{% include_relative _v599/cat-001-001.txt %}{% endcapture %}{% assign q599 = p599 | split: '@@V599@@' %}{% assign cat0o = q599[0] %}{% assign cat0n = q599[1] %}{% assign cat1o = q599[2] %}{% assign cat1n = q599[3] %}{% assign cat2o = q599[4] %}{% assign cat2n = q599[5] %}{% assign cat3o = q599[6] %}{% assign cat3n = q599[7] %}{% assign cat4o = q599[8] %}{% assign cat4n = q599[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}