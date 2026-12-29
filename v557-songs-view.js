---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v554-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v557/songs-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V557@@' %}{% assign songv0o = q557[0] %}{% assign songv0n = q557[1] %}{% assign songv1o = q557[2] %}{% assign songv1n = q557[3] %}{% assign songv2o = q557[4] %}{% assign songv2n = q557[5] %}{{ old | replace: songv0o, songv0n | replace: songv1o, songv1n | replace: songv2o, songv2n }}