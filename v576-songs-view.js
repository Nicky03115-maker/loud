---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v574-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p576 %}{% include_relative _v576/songs-001-001.txt %}{% endcapture %}{% assign q576 = p576 | split: '@@V576@@' %}{% assign songv0o = q576[0] %}{% assign songv0n = q576[1] %}{% assign songv1o = q576[2] %}{% assign songv1n = q576[3] %}{{ old | replace: songv0o, songv0n | replace: songv1o, songv1n }}