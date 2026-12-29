---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v593-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p595a %}{% include_relative _v595/cat-001-001.txt %}{% endcapture %}{% assign q595a = p595a | split: '@@V595@@' %}{% assign cat0o = q595a[0] %}{% assign cat0n = q595a[1] %}{% assign cat1o = q595a[2] %}{% assign cat1n = q595a[3] %}{% assign cat2o = q595a[4] %}{% assign cat2n = q595a[5] %}{% assign cat3o = q595a[6] %}{% assign cat3n = q595a[7] %}{% assign cat4o = q595a[8] %}{% assign cat4n = q595a[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}