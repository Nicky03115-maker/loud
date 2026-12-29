---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v560-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p561 %}{% include_relative _v561/songs-001-001.txt %}{% endcapture %}{% assign q561 = p561 | split: '@@V561@@' %}{% assign songv0o = q561[0] %}{% assign songv0n = q561[1] %}{{ old | replace: songv0o, songv0n }}