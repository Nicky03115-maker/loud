---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v563-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v564/songs-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V564@@' %}{% assign songv0o = q557[0] %}{% assign songv0n = q557[1] %}{% assign songv1o = q557[2] %}{% assign songv1n = q557[3] %}{{ old | replace: songv0o, songv0n | replace: songv1o, songv1n }}