---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v570-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v571/songs-001-001.txt %}{% include_relative _v571/songs-001-002.txt %}{% include_relative _v571/songs-001-003.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V571@@' %}{% assign songv0o = q557[0] %}{% assign songv0n = q557[1] %}{% assign songv1o = q557[2] %}{% assign songv1n = q557[3] %}{% assign songv2o = q557[4] %}{% assign songv2n = q557[5] %}{% assign songv3o = q557[6] %}{% assign songv3n = q557[7] %}{% assign songv4o = q557[8] %}{% assign songv4n = q557[9] %}{% assign songv5o = q557[10] %}{% assign songv5n = q557[11] %}{{ old | replace: songv0o, songv0n | replace: songv1o, songv1n | replace: songv2o, songv2n | replace: songv3o, songv3n | replace: songv4o, songv4n | replace: songv5o, songv5n }}