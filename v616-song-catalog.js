---
permalink: /js/song-catalog.js
---
{% capture base %}{% include_relative v614-song-catalog.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-catalog.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p612 %}{% include_relative _v616/cat-001-001.txt %}{% endcapture %}{% assign q612 = p612 | split: '@@V616@@' %}{% assign cat0o = q612[0] %}{% assign cat0n = q612[1] %}{% assign cat1o = q612[2] %}{% assign cat1n = q612[3] %}{% assign cat2o = q612[4] %}{% assign cat2n = q612[5] %}{% assign cat3o = q612[6] %}{% assign cat3n = q612[7] %}{% assign cat4o = q612[8] %}{% assign cat4n = q612[9] %}{{ old | replace: cat0o, cat0n | replace: cat1o, cat1n | replace: cat2o, cat2n | replace: cat3o, cat3n | replace: cat4o, cat4n }}