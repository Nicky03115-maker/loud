---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v576-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p578 %}{% include_relative _v578/cat-001-001.txt %}{% endcapture %}{% assign q578 = p578 | split: '@@V578@@' %}{% assign cat0o = q578[0] %}{% assign cat0n = q578[1] %}{% assign cat1o = q578[2] %}{% assign cat1n = q578[3] %}{% assign cat2o = q578[4] %}{% assign cat2n = q578[5] %}{% assign cat3o = q578[6] %}{% assign cat3n = q578[7] %}{% assign cat4o = q578[8] %}{% assign cat4n = q578[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}