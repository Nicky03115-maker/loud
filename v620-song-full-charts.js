---
permalink: /js/song-full-charts.js
---
{% capture base %}{% include_relative v618-song-full-charts.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-full-charts.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p619 %}{% include_relative _v620/full-001-001.txt %}{% endcapture %}{% assign q619 = p619 | split: '@@V619@@' %}{% assign full0o = q619[0] %}{% assign full0n = q619[1] %}{% assign full1o = q619[2] %}{% assign full1n = q619[3] %}{% assign full2o = q619[4] %}{% assign full2n = q619[5] %}{{ old | replace: full0o, full0n | replace: full1o, full1n | replace: full2o, full2n }}