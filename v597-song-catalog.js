---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v595-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p597 %}{% include_relative _v597/cat-001-001.txt %}{% endcapture %}{% assign q597 = p597 | split: '@@V597@@' %}{% assign cat0o = q597[0] %}{% assign cat0n = q597[1] %}{% assign cat1o = q597[2] %}{% assign cat1n = q597[3] %}{% assign cat2o = q597[4] %}{% assign cat2n = q597[5] %}{% assign cat3o = q597[6] %}{% assign cat3n = q597[7] %}{% assign cat4o = q597[8] %}{% assign cat4n = q597[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}